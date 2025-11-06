import { IsString, IsNotEmpty, IsOptional, IsEmail, Length, IsBoolean, IsNumber } from 'class-validator';

export class CreateEntrepriseDto {
  @IsString()
  @IsNotEmpty({ message: 'La raison sociale est obligatoire' })
  @Length(1, 255, { message: 'La raison sociale doit contenir entre 1 et 255 caractères' })
  raison_sociale: string;

  @IsOptional()
  @IsString()
  @Length(14, 14, { message: 'Le SIRET doit contenir exactement 14 chiffres' })
  siret?: string;

  @IsOptional()
  @IsString()
  @Length(1, 100)
  forme_juridique?: string;

  @IsOptional()
  @IsString()
  adresse?: string;

  @IsOptional()
  @IsString()
  @Length(5, 5, { message: 'Le code postal doit contenir 5 chiffres' })
  code_postal?: string;

  @IsOptional()
  @IsString()
  @Length(1, 100)
  ville?: string;

  @IsOptional()
  @IsString()
  @Length(1, 20)
  telephone?: string;

  @IsOptional()
  @IsEmail({}, { message: 'Email invalide' })
  email?: string;

  @IsOptional()
  @IsNumber()
  capital_social?: number;

  @IsOptional()
  @IsString()
  @Length(1, 20)
  numero_tva_intra?: string;

  @IsOptional()
  @IsString()
  @Length(1, 10)
  code_naf?: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  regime_fiscal?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsBoolean()
  actif?: boolean;
}
