import { randomUUID } from 'crypto';

export const METADATA = Object.freeze({
  IS_PUBLIC_KEY: 'isPublic',
  PERMISSION: 'permission',
  STATUS: 'status',
  ROLE: 'role',
});

export const ROUTING_FEDERAL_SYMBOL = {
  COMMON_MINIMUM: 0,
  COMMON_MAXIMUM: 12,
  THRIFT_MINIMUM: 21,
  THRIFT_MAXIMUM: 32,
  ELECTRONIC_MINIMUM: 61,
  ELECTRONIC_MAXIMUM: 72,
  TRAVELER_CHECK: 80,
} as const;

export const REGEX = Object.freeze({
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\?\!@#$%&\*]{8,15}$/,
  COLOR: /^[A-Fa-f0-9]{6}$/,
  COLOR_CODE: /^#[0-9A-Fa-f]{6}$/,
  ROUTING_NUMBER: /^\d{9}$/,
});
// added

export const SAMPLE_DESCRIPTION = 'High-quality product with amazing features';
export const SAMPLE_PRODUCT_IMAGE = 'https://example.com/product-image.jpg';
export const SAMPLE_ORDER_STATUS = 'confirmed';

export const SAMPLE_EMAIL = 'Myemail@domain.com';

export const SAMPLE_PHONE = '9898989898';

export const SAMPLE_ADDRESS = '29 Washington Pl, New York';

export const SAMPLE_ZIPCODE = '75001';

export const SAMPLE_CITY = 'Dallas';

export const SAMPLE_STATE = 'Texas';

export const SAMPLE_STREET = 'AMLI 7th Street';

export const SAMPLE_NAME = 'Jane Doe';

export const SAMPLE_FIRST_NAME = 'Jane';

export const SAMPLE_LAST_NAME = 'Doe';

export const SAMPLE_INT = 13;

export const MAX_PRICE_VALUE = 9999999;

export const SAMPLE_PRODUCT_SHIP_TO = 'Individual';

export const SAMPLE_PRODUCT_SHIPPING = 'Standard';

export const SAMPLE_DECIMAL = 12.34;

export const SAMPLE_PASSWORD = 'Mypassword123';

// export const SAMPLE_DESCRIPTION = 'This is a description message';

export const SAMPLE_TYPE = 'Account';

export const SAMPLE_STORE_STATUS = 'Active';

export const SAMPLE_URL_PATH = 'url-path';

export const SAMPLE_UUID = randomUUID();

export const SAMPLE_COLOR = '000000';

export const SAMPLE_COLOR_HEX_CODE = '#000000';

export const SAMPLE_STATUS = 'Active';

export const SAMPLE_BANK_ACCOUNT_NUMBER = '091000019';

export const SAMPLE_BANK_ROUTING_NUMBER = '011401533';

export const SAMPLE_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdGF0dXMiOiJBY3RpdmUiLCJwcm9ncmFtSWQiOm51bGwsInBlcm1pc3Npb25MaXN0IjpbIlBDIiwiUEYiLCJQUCIsIlBTIiwiU0EiLCJTTyIsIlNEIiwiU1IiLCJTUCJdLCJzdWIiOiI2NzU0MTFGOC1DOTMxLTRGMDQtQTZCQS02OUE2NTY1Nzk0OEUiLCJpYXQiOjE2NzA2OTE3NTEsImV4cCI6MTY3MDY5ODk1MX0.4zRehlOD615AtNuQSZiuvEUm5psXP5bY9IbtXyC5nKk';

export const FILE_FIELD_NAME = 'file';

export const FILES_FIELD_NAME = 'files';

export const SAMPLE_USER_ID = randomUUID();

export const SAMPLE_FILE_MIMETYPE = 'image/jpeg';

export const SAMPLE_FILE_TYPE = 'image';

export const SAMPLE_FILE_EXTENSION = 'jpeg';

export const SAMPLE_FILE_NAME = 'filename.jpeg';

export const SAMPLE_FILE_SIZE = 11702;

export const SAMPLE_FILE_ENCODING = '7bit';

export const SAMPLE_FILE_S3_KEY = 'local/filename.jpeg';

export const SAMPLE_FILE_METADATA_RATIO = 0.34;

export const SAMPLE_FILE_S3_URL =
  'https://starter-asset-dev-qa-stg.s3.amazonaws.com/local/filename.jpeg';

export const SAMPLE_FILE_DIRECT_URL =
  'https://example.cloudfront.net/local/4967779c-7b20-4f4a-87ed-439e6e73058c.jpeg?Expires=1674693000&Key-Pair-Id=test1&Signature=test2__';

export const SAMPLE_FILE_URL_PATH =
  '/v1/programs/e29a966c-0ce0-48be-8fbb-cc96b40e7deb/banner-image/45900368-9267-4dea-b60d-7838f67fe4c1';

export const SAMPLE_CSV_FILE_S3_URL =
  'https://microstore-asset-dev-qa-stg.s3.amazonaws.com/local/filename.csv';

export const SAMPLE_FILE_GET_URL = SAMPLE_FILE_URL_PATH + '/url';

export const SAMPLE_ERROR_MSG = 'Cart Item Quantity More Than Inventory Count';

export const SAMPLE_ROLE = 'admin';

export const SAMPLE_FILE_PRIVATE_URL = {
  redirectUrl: SAMPLE_FILE_URL_PATH,
  getUrl: SAMPLE_FILE_GET_URL,
};

export const SAMPLE_MEDIA_FILE_METADATA = {
  ratio: SAMPLE_FILE_METADATA_RATIO,
  mimeType: SAMPLE_FILE_MIMETYPE,
  fileSize: SAMPLE_FILE_SIZE,
};

export const SAMPLE_MEDIA_PRIVATE_FILE = {
  metadata: SAMPLE_MEDIA_FILE_METADATA,
  type: 'image',
  privateUrls: SAMPLE_FILE_PRIVATE_URL,
};

export const SAMPLE_MEDIA_DIRECT_FILE = {
  metadata: SAMPLE_MEDIA_FILE_METADATA,
  type: 'image',
  directUrl: SAMPLE_FILE_DIRECT_URL,
};

export const SAMPLE_BOOL = true;

export const MAX_LIMIT = 1000;

export const SAMPLE_PARENT_PRODUCT_STATUS = 'Active';

// export const SAMPLE_ORDER_STATUS = 'Ordered';

export const SAMPLE_RETURN_ORDER_STATUS = 'Approved';

export const SAMPLE_PAYMENT_METHOD = 'original';

export const SAMPLE_SKU = 'QWERTUI';

export const SAMPLE_REBEL_COLOR = 'Silver';

export const SAMPLE_SIZE = 'AS';

export const SAMPLE_DATE = '2023-02-22T16:30:40.260Z';

export const SAMPLE_THUMBNAIL = SAMPLE_MEDIA_PRIVATE_FILE;

export const SAMPLE_COLOR_TEXT = 'White';
