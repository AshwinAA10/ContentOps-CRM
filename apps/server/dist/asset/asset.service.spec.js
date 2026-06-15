"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const asset_service_1 = require("./asset.service");
describe('AssetService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [asset_service_1.AssetService],
        }).compile();
        service = module.get(asset_service_1.AssetService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=asset.service.spec.js.map