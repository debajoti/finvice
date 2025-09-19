from flask import Flask, jsonify, request
from flask_cors import CORS
from libs.connection import SessionLocal
from models.price import Price
from models.company import Company
from ai.prompt import gpt_analysis
import datetime

app = Flask(__name__)

CORS(app)

@app.route("/prices", methods=["POST"])
def get_prices():
    session = SessionLocal()
    try: 
        data = request.get_json()
        symbols = [];
        for k in data:
            symbols.append(k["symbol"])
        prices = session.query(Price).filter(Price.ticker.in_(symbols)).all()
        def to_dict(obj):
            result = {}
            for c in obj.__table__.columns:
                value = getattr(obj, c.name)
                if isinstance(value, (datetime.date, datetime.datetime)):
                    value = value.isoformat()
                result[c.name] = value
            return result
        analysis = gpt_analysis([to_dict(p) for p in prices])
        return analysis;
    except Exception as e:
        session.rollback() 
        print("Error in /companies:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        session.close()

@app.route("/companies")
def get_companies():
    session = SessionLocal()
    try:
        companies = session.query(Company).all()
        def to_dict(company):
            return {c.name: getattr(company, c.name) for c in company.__table__.columns}
        return jsonify([to_dict(c) for c in companies])
    except Exception as e:
        session.rollback() 
        print("Error in /companies:", e)
        return jsonify({"error": str(e)}), 500
    finally:
        session.close()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)