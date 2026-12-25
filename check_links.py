"""Check catalogue URLs on trusted branches. No third-party dependencies."""
import json
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from http.client import HTTPException
from urllib.error import HTTPError
from urllib.request import Request, urlopen

FIELDS = ('source', 'website', 'licenseSource', 'download', 'officialDownload',
          'requirements', 'macSource', 'windowsSource')


def probe(url):
    try:
        request = Request(url, headers={'User-Agent': 'OpenAccess-directory/3.0'})
        with urlopen(request, timeout=10) as response:
            return response.status
    except HTTPError as error:
        return error.code
    except (OSError, HTTPException, ValueError):
        return 0


def main():
    links = {}
    with open('catalog.json', encoding='utf8') as file:
        for record in json.load(file):
            for field in FIELDS:
                if record[field]:
                    links.setdefault(record[field], set()).add(record['id'])
    failed = {}
    with ThreadPoolExecutor(8) as pool:
        jobs = {pool.submit(probe, url): url for url in links}
        for index, job in enumerate(as_completed(jobs), start=1):
            code, url = job.result(), jobs[job]
            if not 200 <= code < 400:
                failed[url] = code
                print(code or 'Network error', url, ', '.join(sorted(links[url])), flush=True)
            if index % 100 == 0:
                print(index, 'of', len(links), 'checked', flush=True)
    print(len(links), 'checked,', len(failed), 'need review')
    return int(any(code in (404, 410) for code in failed.values()))


if __name__ == '__main__':
    sys.exit(main())
