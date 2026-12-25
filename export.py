import json, csv
with open('catalog.json', encoding='utf8') as source:
    data = json.load(source)
with open('catalog.csv','w',encoding='utf8',newline='') as target:
    writer = csv.writer(target)
    writer.writerow(data[0])
    for entry in data:
        row = [' | '.join(entry[k]) if isinstance(entry[k],list) else entry[k] for k in data[0]]
        writer.writerow(["'" + v if isinstance(v,str) and v.lstrip().startswith(('=','+','-','@')) else v for v in row])
