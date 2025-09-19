from apscheduler.schedulers.blocking import BlockingScheduler
import datetime
from controllers.openBBHandler import fetch_and_sync;
from pytz import timezone

scheduler = BlockingScheduler();

def job():
    print(f"Fetching & Syncing at {datetime.datetime.now()}")
    try:
        fetch_and_sync()
        print("Data fetch and store completed")
    except Exception as e:
        print(f"Error : {e}");


scheduler.add_job(job, "cron", hour=21, minute=0, timezone=timezone("Asia/Kolkata"))
