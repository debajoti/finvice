export interface Company {
  symbol: string;
  name: string;
  legal_name?: string | null;
  stock_exchange: string;
  sector: string;
  industry_category: string;

  market_cap?: number | null;
  employees?: number | null;
  dividend_yield?: number | null;
  beta?: number | null;

  company_url?: string | null;
  business_phone_no?: string | null;
  hq_address1?: string | null;
  hq_address_city?: string | null;
  hq_address_postal_code?: string | null;
  hq_state?: string | null;
  hq_country?: string | null;

  long_description?: string | null;
}
