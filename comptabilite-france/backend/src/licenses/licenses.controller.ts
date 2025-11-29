import { Controller, Get, Post, Body, Param, Put, Delete, NotFoundException } from '@nestjs/common';
import { LicensesService } from './licenses.service';
import { License, LicenseStatus } from './license.entity';

@Controller('licenses')
export class LicensesController {
  constructor(private readonly licensesService: LicensesService) {}

  /**
   * Vérifier si une licence est valide pour un utilisateur Firebase
   * Route publique utilisée par le frontend PWA
   */
  @Get('check/:firebaseUid')
  async checkLicense(@Param('firebaseUid') firebaseUid: string) {
    const license = await this.licensesService.findByFirebaseUid(firebaseUid);

    if (!license) {
      return {
        valid: false,
        status: 'not_found',
        message: 'Aucune licence trouvée. Contactez le support.',
      };
    }

    const isValid = this.licensesService.isLicenseValid(license);

    return {
      valid: isValid,
      status: license.status,
      expiration_date: license.expiration_date,
      max_entreprises: license.max_entreprises,
      message: isValid
        ? 'Licence active'
        : license.status === LicenseStatus.EXPIRED
        ? 'Licence expirée. Veuillez renouveler votre abonnement.'
        : license.status === LicenseStatus.SUSPENDED
        ? 'Licence suspendue. Contactez le support.'
        : 'Licence invalide.',
    };
  }

  /**
   * Créer une nouvelle licence
   * Route admin
   */
  @Post()
  async create(@Body() data: Partial<License>) {
    return this.licensesService.create(data);
  }

  /**
   * Lister toutes les licences
   * Route admin
   */
  @Get()
  async findAll() {
    return this.licensesService.findAll();
  }

  /**
   * Récupérer une licence par ID
   * Route admin
   */
  @Get(':id')
  async findOne(@Param('id') id: number) {
    const license = await this.licensesService.findOne(id);
    if (!license) {
      throw new NotFoundException('Licence non trouvée');
    }
    return license;
  }

  /**
   * Mettre à jour une licence
   * Route admin
   */
  @Put(':id')
  async update(@Param('id') id: number, @Body() data: Partial<License>) {
    return this.licensesService.update(id, data);
  }

  /**
   * Suspendre une licence (client ne paie plus)
   * Route admin
   */
  @Post(':id/suspend')
  async suspend(@Param('id') id: number) {
    return this.licensesService.updateStatus(id, LicenseStatus.SUSPENDED);
  }

  /**
   * Réactiver une licence
   * Route admin
   */
  @Post(':id/activate')
  async activate(@Param('id') id: number) {
    return this.licensesService.updateStatus(id, LicenseStatus.ACTIVE);
  }

  /**
   * Supprimer une licence
   * Route admin
   */
  @Delete(':id')
  async remove(@Param('id') id: number) {
    return this.licensesService.remove(id);
  }
}
