"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = require("dotenv");
dotenv.config();
const config = {
    keydbPassword: process.env.KEYDB_PASSWORD || '',
    keydbPort: process.env.KEYDB_PORT || '',
    keydbHost: process.env.KEYDB_HOST || '',
    dbHost: process.env.DB_HOST || '127.0.0.1',
    dbPort: process.env.DB_PORT || 5431,
    dbName: process.env.DB_NAME || 'postgres',
    dbUser: process.env.DB_USER || 'postgres',
    dbPassword: process.env.DB_PASSWORD || 'example',
    s3KeyId: process.env.S3_KEY_ID || 'YCAJEpYGFthXhskTLwUIngU5d',
    s3SecretKey: process.env.S3_SECRET_KEY || 'YCMt47iZJsCPjddA_UV9cz2G1Yu9cI0dnJ1wyehI',
    s3EndPoint: process.env.S3_ENDPOINT || 'https://storage.yandexcloud.net',
    s3Bucket: process.env.S3_BUCKET || 'ddsgt',
    region: process.env.REGION || 'ru-central1',
    jwtSecret: process.env.JWT_SECRET || 'sdfg045345dsgfjk9033234dSDFDSF',
    vkPrivateKey: process.env.VK_PRIVATE_KEY || '',
    vkServiceKey: process.env.VK_SERVICE_KEY || '',
    vkClientId: process.env.VK_CLIENT_ID || '',
    backendUrl: process.env.PUBLIC_API_URL || 'http://localhost:8000',
    frontendUrl: process.env.PUBLIC_FRONT_URL || 'http://localhost:3000',
    botToken: process.env.BOT_TOKEN || '',
    botChat: process.env.BOT_CHAT || '',
    dadataToken: process.env.DADATA_TOKEN || '',
    dadataSecret: process.env.DADATA_SECRET || '',
    youKassaSecret: process.env.YOUKASSA_SECRET || '',
    youKassaShopId: process.env.YOUKASSA_SHOP_ID || '',
    youKassaUrl: process.env.YOUKASSA_URL || '',
    zvonokKey: process.env.ZVONOK_KEY || '',
    zvonokCompany: process.env.ZVONOK_COMPANY || '',
};
exports.default = config;
//# sourceMappingURL=config.js.map