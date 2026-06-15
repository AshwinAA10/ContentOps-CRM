"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenEncryptionService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = require("crypto");
let TokenEncryptionService = class TokenEncryptionService {
    constructor() {
        this.algorithm = 'aes-256-gcm';
        this.ivLength = 12;
        this.tagLength = 16;
        const encryptionKey = process.env.ENCRYPTION_KEY;
        if (!encryptionKey) {
            throw new Error('ENCRYPTION_KEY environment variable is required');
        }
        this.key = Buffer.from(encryptionKey, 'hex').slice(0, 32);
        if (this.key.length !== 32) {
            throw new Error('ENCRYPTION_KEY must be a 64-character hex string (32 bytes)');
        }
    }
    encrypt(text) {
        const iv = (0, crypto_1.randomBytes)(this.ivLength);
        const cipher = (0, crypto_1.createCipheriv)(this.algorithm, this.key, iv);
        const encryptedData = Buffer.concat([cipher.update(text, 'utf8'), cipher.final()]);
        const tag = cipher.getAuthTag();
        return {
            iv: iv.toString('hex'),
            encryptedData: encryptedData.toString('hex'),
            tag: tag.toString('hex'),
        };
    }
    decrypt(iv, encryptedData, tag) {
        const decipher = (0, crypto_1.createDecipheriv)(this.algorithm, this.key, Buffer.from(iv, 'hex'));
        decipher.setAuthTag(Buffer.from(tag, 'hex'));
        const decrypted = Buffer.concat([
            decipher.update(Buffer.from(encryptedData, 'hex')),
            decipher.final(),
        ]);
        return decrypted.toString('utf8');
    }
};
exports.TokenEncryptionService = TokenEncryptionService;
exports.TokenEncryptionService = TokenEncryptionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], TokenEncryptionService);
//# sourceMappingURL=token-encryption.service.js.map