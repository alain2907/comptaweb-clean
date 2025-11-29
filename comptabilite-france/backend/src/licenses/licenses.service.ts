import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { License, LicenseStatus } from './license.entity';

@Injectable()
export class LicensesService {
  constructor(
    @InjectRepository(License)
    private licensesRepository: Repository<License>,
  ) {}

  /**
   * Créer une nouvelle licence
   */
  async create(data: Partial<License>): Promise<License> {
    const license = this.licensesRepository.create(data);
    return this.licensesRepository.save(license);
  }

  /**
   * Trouver toutes les licences
   */
  async findAll(): Promise<License[]> {
    return this.licensesRepository.find({
      order: { created_at: 'DESC' },
    });
  }

  /**
   * Trouver une licence par ID
   */
  async findOne(id: number): Promise<License | null> {
    return this.licensesRepository.findOne({ where: { id } });
  }

  /**
   * Trouver une licence par Firebase UID
   */
  async findByFirebaseUid(firebaseUid: string): Promise<License | null> {
    return this.licensesRepository.findOne({
      where: { firebase_uid: firebaseUid },
    });
  }

  /**
   * Mettre à jour une licence
   */
  async update(id: number, data: Partial<License>): Promise<License> {
    const license = await this.findOne(id);
    if (!license) {
      throw new NotFoundException('Licence non trouvée');
    }

    Object.assign(license, data);
    return this.licensesRepository.save(license);
  }

  /**
   * Changer le statut d'une licence
   */
  async updateStatus(id: number, status: LicenseStatus): Promise<License> {
    const license = await this.findOne(id);
    if (!license) {
      throw new NotFoundException('Licence non trouvée');
    }

    license.status = status;
    return this.licensesRepository.save(license);
  }

  /**
   * Supprimer une licence
   */
  async remove(id: number): Promise<void> {
    const result = await this.licensesRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Licence non trouvée');
    }
  }

  /**
   * Vérifier si une licence est valide
   */
  isLicenseValid(license: License): boolean {
    if (!license) return false;

    // Si suspendue, invalide
    if (license.status === LicenseStatus.SUSPENDED) {
      return false;
    }

    // Si expirée, invalide
    if (license.status === LicenseStatus.EXPIRED) {
      return false;
    }

    // Vérifier la date d'expiration si elle existe
    if (license.expiration_date) {
      const today = new Date();
      const expirationDate = new Date(license.expiration_date);

      if (today > expirationDate) {
        // Marquer comme expirée
        this.updateStatus(license.id, LicenseStatus.EXPIRED);
        return false;
      }
    }

    // Active ou trial
    return license.status === LicenseStatus.ACTIVE || license.status === LicenseStatus.TRIAL;
  }
}
