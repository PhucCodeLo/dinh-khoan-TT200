import json
import glob

all_accounts = []

for file in glob.glob("data/*.json"):
    with open(file, "r", encoding="utf-8") as f:
        data = json.load(f)
        all_accounts.append(data)

with open("all_accounts.json", "w", encoding="utf-8") as f:
    json.dump(all_accounts, f, ensure_ascii=False, indent=2)

print("✅ Đã gộp dữ liệu xong!")
