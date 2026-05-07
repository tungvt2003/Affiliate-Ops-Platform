import { PartialType } from '@nestjs/swagger';
import { AttachCampaignCreatorDto } from './attach-campaign-creator.dto';

export class UpdateCampaignCreatorDto extends PartialType(AttachCampaignCreatorDto) {}
