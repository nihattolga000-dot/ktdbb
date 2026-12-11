import Iyzipay from 'iyzipay';

function getIyzipay() {
  const apiKey = process.env.IYZICO_API_KEY;
  const secretKey = process.env.IYZICO_SECRET_KEY;
  if (!apiKey || !secretKey) {
    throw new Error('IYZICO_API_KEY ve IYZICO_SECRET_KEY .env dosyasında tanımlı olmalıdır.');
  }
  return new Iyzipay({
    apiKey,
    secretKey,
    uri: process.env.IYZICO_BASE_URL || 'https://sandbox-api.iyzipay.com',
  });
}

export interface BinCheckResult {
  status: string;
  binNumber?: string;
  cardType?: string;
  cardAssociation?: string;
  cardFamily?: string;
  bankName?: string;
  bankCode?: number;
  commercial?: number;
  errorMessage?: string;
}

export function checkBin(binNumber: string, conversationId: string): Promise<BinCheckResult> {
  return new Promise((resolve, reject) => {
    getIyzipay().binNumber.retrieve(
      {
        locale: Iyzipay.LOCALE.TR,
        conversationId,
        binNumber: binNumber.slice(0, 6),
      },
      (err: unknown, result: BinCheckResult) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

export interface ThreeDSInitParams {
  conversationId: string;
  price: string;
  paidPrice: string;
  basketId: string;
  callbackUrl: string;
  paymentCard: {
    cardHolderName: string;
    cardNumber: string;
    expireMonth: string;
    expireYear: string;
    cvc: string;
    registerCard?: string;
  };
  buyer: {
    id: string;
    name: string;
    surname: string;
    gsmNumber: string;
    email: string;
    identityNumber: string;
    registrationAddress: string;
    ip: string;
    city: string;
    country: string;
  };
  shippingAddress: {
    contactName: string;
    city: string;
    country: string;
    address: string;
  };
  billingAddress: {
    contactName: string;
    city: string;
    country: string;
    address: string;
  };
  basketItems: Array<{
    id: string;
    name: string;
    category1: string;
    itemType: string;
    price: string;
  }>;
}

export interface ThreeDSInitResult {
  status: string;
  threeDSHtmlContent?: string;
  paymentId?: string;
  conversationId?: string;
  errorMessage?: string;
  errorCode?: string;
}

export function initialize3DSecurePayment(params: ThreeDSInitParams): Promise<ThreeDSInitResult> {
  return new Promise((resolve, reject) => {
    getIyzipay().threedsInitialize.create(
      {
        locale: Iyzipay.LOCALE.TR,
        currency: Iyzipay.CURRENCY.TRY,
        installment: '1',
        paymentChannel: Iyzipay.PAYMENT_CHANNEL.WEB,
        paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
        ...params,
      },
      (err: unknown, result: ThreeDSInitResult) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}

export interface ThreeDSAuthResult {
  status: string;
  paymentId?: string;
  conversationId?: string;
  paidPrice?: number;
  errorMessage?: string;
  errorCode?: string;
}

export function complete3DSecurePayment(
  paymentId: string,
  conversationData?: string,
  conversationId?: string
): Promise<ThreeDSAuthResult> {
  return new Promise((resolve, reject) => {
    getIyzipay().threedsPayment.create(
      {
        locale: Iyzipay.LOCALE.TR,
        conversationId: conversationId || paymentId,
        paymentId,
        ...(conversationData ? { conversationData } : {}),
      },
      (err: unknown, result: ThreeDSAuthResult) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
}
