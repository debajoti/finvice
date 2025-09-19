import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models.price import Base
from dotenv import load_dotenv

load_dotenv()

# CONNECTION_URI = os.getenv("CONNECTION_URI")
AIVEN_CONNECTION_URI = os.getenv("AIVEN_CONNECT_URI")
if not AIVEN_CONNECTION_URI:
    raise ValueError("AIVEN_CONNECT_URI environment variable not set")

CA_PATH = os.getenv("MYSQL_SSL_CA")

if CA_PATH:
    engine = create_engine(
        AIVEN_CONNECTION_URI,
        echo=False,
        connect_args={"ssl": {"ca": CA_PATH}}
    )
else:
    engine = create_engine(
        AIVEN_CONNECTION_URI,
        echo=False,
        connect_args={"ssl": True}
    )

# engine = create_engine(
#     CONNECTION_URI,
#     echo = False
# )

Session = sessionmaker(bind=engine)
session = Session()

Base.metadata.create_all(engine)