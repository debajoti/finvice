import json
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI()

def gpt_analysis(Portfolio) :
    Portfolio_str = json.dumps(Portfolio, indent=2)
    system_prompt = f"""
    You are a business analyst who have done specializations on stock market analysis. You know all the algothims that are possible for trading. Your main task is to provide highly reliable trading tips like depending upon the data that is provided. You can get the past data & depending upon the recent data you have to predict what user should do should he sell the stock or hold it or buy it. 
    Input Data: {Portfolio_str}
    Output : Prediction of user with concrete logic if the user should hold or sell or buy one stock means you are going to give future predictions about the stocks depending upon parameters.    
    Output Format (as JSON):
    {{
    "analysis": [
        {{
        "symbol": "<stock symbol>",
        "trend_analysis": "<trend description>",
        "volume_analysis": "<volume insights>",
        "recommendation": "buy | hold | sell",
        "reason": "<detailed explanation>",
        "risk": "<low | medium | high>"
        }},
    ],
    "summary": "<overall summary and advice for the portfolio>"
    }}

    Respond ONLY in this JSON format.
    Output Type : "application/json"
    """
    result = client.chat.completions.create(
        model="chatgpt-4o-latest",
        response_format={"type": "json_object"},
        messages=[
            {"role": "system", "content": system_prompt},
            {"role" : "user", "content": "What are the best decisions I can take after analysing the data?"}
        ]
    )
    return result.choices[0].message.content