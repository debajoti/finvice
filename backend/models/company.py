from sqlalchemy import Column, String, Float, Integer, Text
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class Company(Base):
    __tablename__ = "companies"

    symbol = Column(String(20), primary_key=True)
    name = Column(String(255))
    legal_name = Column(String(255), nullable=True)
    stock_exchange = Column(String(50))
    sector = Column(String(100))
    industry_category = Column(String(100))
    market_cap = Column(Float, nullable=True)
    employees = Column(Integer, nullable=True)
    dividend_yield = Column(Float, nullable=True)
    beta = Column(Float, nullable=True)
    
    company_url = Column(String(255), nullable=True)
    business_phone_no = Column(String(50), nullable=True)
    hq_address1 = Column(String(255), nullable=True)
    hq_address_city = Column(String(100), nullable=True)
    hq_address_postal_code = Column(String(20), nullable=True)
    hq_state = Column(String(50), nullable=True)
    hq_country = Column(String(100), nullable=True)

    long_description = Column(Text, nullable=True)
