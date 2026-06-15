export declare class TokenEncryptionService {
    private readonly algorithm;
    private readonly key;
    private readonly ivLength;
    private readonly tagLength;
    constructor();
    encrypt(text: string): {
        iv: string;
        encryptedData: string;
        tag: string;
    };
    decrypt(iv: string, encryptedData: string, tag: string): string;
}
