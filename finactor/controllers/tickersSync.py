from openbb import obb
from libs.connection import session
from models.company import Company
from controllers.constants import TICKERS
from libs.connection import engine
from models.company import Base, Company

def fetch_and_sync_profiles():
    Base.metadata.create_all(bind=engine)
    new_records = []

    for ticker in TICKERS:
        try:
            data = obb.equity.profile(ticker)
            profile = data.to_df().iloc[0]

            existing = session.query(Company).filter_by(symbol=ticker).first()
            if existing:
                session.delete(existing)

            company = Company(
                symbol = ticker,
                name = profile.get("name"),
                legal_name = profile.get("legal_name"),
                stock_exchange = profile.get("stock_exchange"),
                sector = profile.get("sector"),
                industry_category = profile.get("industry_category"),
                market_cap = profile.get("market_cap"),
                employees = profile.get("employees"),
                dividend_yield = profile.get("dividend_yield"),
                beta = profile.get("beta"),
                company_url = profile.get("company_url"),
                business_phone_no = profile.get("business_phone_no"),
                hq_address1 = profile.get("hq_address1"),
                hq_address_city = profile.get("hq_address_city"),
                hq_address_postal_code = profile.get("hq_address_postal_code"),
                hq_state = profile.get("hq_state"),
                hq_country = profile.get("hq_country"),
                long_description = profile.get("long_description"),
            )

            new_records.append(company)
            print(f"{ticker} -> Profile synced")

        except Exception as e:
            print(f"{ticker} -> Profile fetch error: {e}")
            continue

    if new_records:
        session.add_all(new_records)
        session.commit()
        print("Updated Company List.")
