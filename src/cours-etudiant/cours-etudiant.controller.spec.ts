import { Test, TestingModule } from '@nestjs/testing';
import { CoursEtudiantController } from './cours-etudiant.controller.js';

describe('CoursEtudiantController', () => {
  let controller: CoursEtudiantController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CoursEtudiantController],
    }).compile();

    controller = module.get<CoursEtudiantController>(CoursEtudiantController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
