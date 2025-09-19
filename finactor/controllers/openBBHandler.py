from openbb import obb
import datetime
from libs.connection import session
from models.price import Price
from controllers.constants import TICKERS

def fetch_and_sync():
    today = datetime.date.today()
    start_date = (today - datetime.timedelta(days=7)).strftime("%Y-%m-%d")
    end_date = today.strftime("%Y-%m-%d")
    yesterday_date = datetime.date.today() - datetime.timedelta(days=1)
    
    new_records = []

    for ticker in TICKERS:
        try:
            data = obb.equity.price.historical(ticker, start_date=start_date, end_date=end_date)
            df = data.to_df()
            # print (df.index)
            if df.empty:
                print(f"No data found for {ticker}")
                continue

            # Get the last valid index
            last_index = df.last_valid_index()
            
            # Checking the already existing element
            existing_price = session.query(Price).filter_by(ticker=ticker, date=last_index).first()
            if existing_price:
                session.query(Price).filter_by(ticker=ticker, date=last_index).delete()
                
            row = df.loc[last_index]
            
            price = Price(
                ticker = ticker,
                date = row.name,
                open = row["open"],
                high = row["close"],
                low = row["low"],
                close = row["close"],
                volume = int(row["volume"])
            )
            
            new_records.append(price)
            print(f"{ticker} -> {row.name} | Uploaded")
        except Exception as e:
            print(f"{ticker} -> Fetch error: {e}")
            continue
    
    session.add_all(new_records)
    session.commit()
