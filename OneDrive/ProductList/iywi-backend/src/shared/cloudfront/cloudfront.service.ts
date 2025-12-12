import { Config } from '@config';
import { Injectable } from '@nestjs/common';
import { RescaleMode } from '@types';
import { CloudFront } from 'aws-sdk';
import memoize from 'memoizee';
import tk from 'timekeeper';

@Injectable()
export class CloudFrontService {
  private getTruncatedTime = (n: number) => {
    const d = new Date();

    if (n) {
      d.setMinutes(Math.floor(d.getMinutes() / n) * n);
      d.setSeconds(0);
      d.setMilliseconds(0);
    }

    return d;
  };

  private createNewSignedUrl = (
    url: string,
    expirationEpochInSeconds: number,
    lastTruncatedTimeISO: string,
  ) => {
    const options = {
      url,
      policy: JSON.stringify({
        Statement: [
          {
            Resource: url,
            Condition: {
              DateLessThan: {
                'AWS:EpochTime': expirationEpochInSeconds,
              },
            },
          },
        ],
      }),
    };
    const signer = new CloudFront.Signer(
      Config.AWSConfig.CFPublicKey,
      Config.AWSConfig.CFPrivateKey,
    );

    // Freeze time to rounded time and sign the url SYNCHRONOUSLY
    return tk.withFreeze(lastTruncatedTimeISO, () =>
      signer.getSignedUrl(options),
    );
  };

  // Memoize signing calls.
  private mCreateSignedUrl = memoize(this.createNewSignedUrl, {
    length: false,
    max: 40000,
    maxAge: Config.AWSConfig.maxExpiryMs,
  });

  /* NOTE:
      getSignedUrl can be synchronous or asynchronous
      Use synchronous version so that freezing the time does not interfere with other time-dependent parts of the codebase. 
      But keep in mind not to use the callback or the Promise version of the function as those do not come with the same guarantees.
      ref: https://advancedweb.hu/cacheable-s3-signed-urls/
  
      Do not use below async version if truncating time to keep same signature on url for time interval
  
      return new Promise<string>((resolve, reject) => {
        signer.getSignedUrl(options, (err, signedUrl: string) => {
          if (err) {
            return reject(err);
          }
          return resolve(signedUrl);
        });
      });
  */

  isValidScale = (scale: any): scale is RescaleMode =>
    [RescaleMode.cover, RescaleMode.contain].includes(scale);

  getSignedUrl = ({
    s3Key,
    expireTimeMs = Config.AWSConfig.maxExpiryMs,
    scale,
    size,
    original,
  }: {
    s3Key: string;
    expireTimeMs?: number;
    scale?: RescaleMode;
    size?: number;
    original?: boolean;
  }) => {
    const url = new URL(`${Config.AWSConfig.CFBaseUrl}/${s3Key}`);

    // Add size, scale and original params.
    url.searchParams.append('size', size ? size.toString() : '*');
    url.searchParams.append('scale', this.isValidScale(scale) ? scale : '*');
    url.searchParams.append(
      'original',
      typeof original === 'boolean' ? original.toString() : '*',
    );

    // Rounding time to nearest interval slot
    const lastTruncatedTime = this.getTruncatedTime(
      Config.AWSConfig.cacheLinkIntervalMins,
    );

    // Calculate expiration-at from the rounded time
    const expireAtMs = lastTruncatedTime.getTime() + expireTimeMs;
    const expirationEpochInSeconds = Math.floor(expireAtMs / 1000); //convert to seconds

    return this.mCreateSignedUrl(
      url.toString(),
      expirationEpochInSeconds,
      lastTruncatedTime.toISOString(),
    );
  };
}
