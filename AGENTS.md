# Project Architecture

- Keep the homepage route eager and its lower-page sections in a separately requested chunk so non-critical content cannot block the opening portrait and heading; keep secondary routes lazy.