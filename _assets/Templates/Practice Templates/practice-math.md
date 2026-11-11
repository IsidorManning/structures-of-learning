---
problem_id: <% tp.date.now("YYYYMMDDHHmm") %>
folder_path: <% tp.file.folder() %>
field: mathematics
topic: <% tp.file.cursor(1) %> 
source: <% tp.file.cursor(2) %> 
source_id: <% tp.file.cursor(3) %> 
difficulty: <% tp.file.cursor(4) %>
created: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.file.title %>

## Problem Statement
> [!abstract] Problem
> <% tp.file.cursor(5) %> 
## Solution
<% tp.file.cursor(6) %> 