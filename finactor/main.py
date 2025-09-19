from controllers.scheduler import scheduler, job
from controllers.tickersSync import fetch_and_sync_profiles
def main():
    print("🚀 Scheduler started... waiting for jobs")
    i = False;
    if (i != True):
        fetch_and_sync_profiles()
        i = True
    job() # testing
    scheduler.start()

if __name__ == "__main__":
    main()
