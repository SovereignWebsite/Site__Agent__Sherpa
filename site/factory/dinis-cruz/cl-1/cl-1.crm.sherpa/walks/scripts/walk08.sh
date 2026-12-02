#!/usr/bin/env bash
# Walk 08: the agent views, curl only, as an agent that knows only the site's address.
set -u; B=https://crm.tool.sovereignweb.site; O="$1"; cd "$O" || exit 1
echo "start $(date -u +%H:%M:%SZ) $(curl -s "$B/?x=$RANDOM" | grep -o 'v0\.1\.[0-9]* · [0-9a-f]*')"
get(){ curl -s -D "$2.h" -o "$2" -w "%{http_code} %{content_type} %{size_download}B" "$B$1"; echo "  $1"; }
# 1. Where would a cold agent look first?
get /llms.txt llms.txt; grep -n -i "agent" llms.txt | head -8
get /join/ join.html; python3 -I -c "import re,html,sys;s=open('join.html').read();i=s.find('Reading the app as an agent');print('join section found:',i>=0);t=re.sub(r'<[^>]+>',' ',s[i:i+4000]) if i>=0 else '';print(html.unescape(re.sub(r'\s+',' ',t))[:1500])"
# 2. The index
get /app/agent/records.json records.json
# 3. Each page, JSON and Markdown
for p in today decisions people board follow-ups welcome me; do get /app/agent/$p.json $p.json; get /app/agent/$p.md $p.md; done
echo "end $(date -u +%H:%M:%SZ)"
