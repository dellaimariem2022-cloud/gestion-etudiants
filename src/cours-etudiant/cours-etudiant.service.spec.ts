import { Test, TestingModule } from '@nestjs/testing';
import { CoursEtudiantService } from './cours-etudiant.service.js';

describe('CoursEtudiantService', () => {
  let service: CoursEtudiantService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CoursEtudiantService],
    }).compile();

    service = module.get<CoursEtudiantService>(CoursEtudiantService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
