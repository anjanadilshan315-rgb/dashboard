export type StudioPlan = 'free'|'basic'|'standard'|'premium';
export interface StudioInvitation {
  id:string;plan:StudioPlan;customerId:number;email:string;customerName:string;
  brideName:string;groomName:string;weddingDate:string;venueName:string;
  published:boolean;blocked:boolean;hasChanges:boolean;guestCount:number;attendingCount:number;
  updatedAt:string;inviteUrl:string;
}
export interface StudioDetail extends StudioInvitation {
  details:Record<string,unknown>;notes:string;version:number;
  guests:{token:string;name:string;status:string;repliedAt:string|null;reply:Record<string,unknown>|null;tableId:string;group:string;notes:string}[];
  tickets:{id:string;message:string;status:string;createdAt:string}[];
}
