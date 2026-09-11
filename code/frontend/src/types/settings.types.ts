export interface GeneralSettingsData {
  storeName: string;
  currency: string;
  supportEmail: string;
  supportPhone: string;
  storeAddress: string;
  updatedAt?: any;
}


export interface ShippingSettingsData {
  localFlatRate: number;
  localEstTime: string;
  outstationFlatRate: number;
  outstationEstTime: string;
  updatedAt?: any;
}

export interface PaymentSettingsData {
  codEnabled: boolean;
  onlineEnabled: boolean;
  updatedAt?: any;
}

export interface NotificationSettingsData {
  customerOrderEmail: boolean;
  adminOrderEmail: boolean;
  orderDispatchedSms: boolean;
  lowStockEmail: boolean;
  lowStockThreshold: number;
  updatedAt?: any;
}
