export type JsonRecord = Record<string, unknown>;

export type TravelRule = {
  status?: string;
  reason?: string;
  [key: string]: unknown;
};

export type Settlement = {
  id: string;
  orderId?: string;
  status?: string;
  asset?: string;
  chain?: string;
  destinationAddress?: string;
  txHash?: string;
  metadata?: {
    travelRule?: TravelRule | null;
    failureReason?: string;
    reason?: string;
    [key: string]: unknown;
  } | null;
  createdAt?: string;
  broadcastedAt?: string;
  confirmedAt?: string;
  confirmations?: number;
  order?: {
    id?: string;
    pair?: string;
    [key: string]: unknown;
  } | null;
  [key: string]: unknown;
};

export type OperationalOrder = {
  id?: string;
  pair?: string;
  side?: string;
  status?: string;
  route?: string;
  createdAt?: string;
  amountIn?: string;
  amountOut?: string | null;
  providerOrderRef?: string | null;
  complianceBlockReason?: string | null;
  metadata?: {
    travelRule?: TravelRule | null;
    clientRequestId?: string;
    failureReason?: string;
    reason?: string;
    [key: string]: unknown;
  } | null;
  quote?: {
    source?: string;
    spreadBps?: number | string;
    metadata?: {
      providerRef?: string;
      [key: string]: unknown;
    } | null;
    [key: string]: unknown;
  } | null;
  wallet?: {
    address?: string;
    [key: string]: unknown;
  } | null;
  settlements?: Settlement[];
  [key: string]: unknown;
};

export type ExchangeOrder = OperationalOrder & { id: string };

export type ExchangeQuote = {
  id: string;
  pair: string;
  baseAsset: string;
  quoteAsset: string;
  amountIn: string;
  amountOut: string;
  rate: string;
  feeAmount: string;
  source: string;
  expiresAt: string;
};

export type ProviderStatus = {
  mode?: string;
  fallbackActive?: boolean;
  [key: string]: unknown;
};

export type SupportMessage = {
  id?: string;
  senderType?: string;
  messageText?: string;
  [key: string]: unknown;
};

export type SupportThread = {
  id?: string;
  subject?: string;
  status?: string;
  messages?: SupportMessage[];
  [key: string]: unknown;
};

export type KycStatus = {
  status?: string;
  [key: string]: unknown;
};

export type ChainConfig = {
  rpcUrl: string;
  networkPassphrase: string;
  contracts?: {
    daoGovernance?: string;
    rwaMarketplace?: string;
    rwaTokenizer?: string;
    loansPool?: string;
    stablecoin?: string;
    [key: string]: string | undefined;
  };
  [key: string]: unknown;
};

export type PortfolioPayload = {
  fiatAvailable?: string | number;
  balances?: Array<{ asset: string; amount: string }>;
  recentOrders?: ExchangeOrder[];
  [key: string]: unknown;
};

export type HistoryItem = {
  id?: string;
  type?: string;
  data?: {
    amountIn?: string;
    amountOut?: string;
    route?: string;
    orderId?: string;
    asset?: string;
    txHash?: string;
    amount?: string | number;
    subject?: string;
    metadata?: {
      travelRule?: TravelRule | null;
      [key: string]: unknown;
    } | null;
    [key: string]: unknown;
  } | null;
  summary?: string;
  status?: string;
  createdAt?: string;
  [key: string]: unknown;
};

export type UnifiedHistory = {
  items?: HistoryItem[];
  providers?: Record<string, ProviderStatus>;
  [key: string]: unknown;
};

export type TelemetryMetadata = Record<string, unknown>;
