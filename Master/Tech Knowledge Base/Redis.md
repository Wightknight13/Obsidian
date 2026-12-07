
[[Redis]]

[[redis-clli]]

Below was ned for HAck the box challenge

Usage: redis-cli [OPTIONS] [cmd [arg [arg ...]]]  
-h <hostname> Server hostname (default: 127.0.0.1).  
-p <port> Server port (default: 6379).  
-a <password> Password to use when connecting to the server.  
--user <username> Used to send ACL style 'AUTH username pass'. Needs -a.  
--pass <password> Alias of -a for consistency with the new --user option.  
-c Enable cluster mode  
--tls Establish a secure TLS connection.  
--bigkeys Sample Redis keys looking for keys with --hotkeys Sample Redis keys looking for hot keys.  
--scan List all keys using the SCAN command.  
--eval <file> Send an EVAL command using the Lua script --cluster <command> [args...] [opts...]

--

AI Overview

==The command used to obtain information and statistics about a connected Redis server is== **`INFO`**. 

Running the base command retrieves all metrics, or you can specify a category (e.g., `INFO memory`, `INFO stats`, or `INFO cpu`). 

--
03e1d2b376c37ab3f5319922053953eb
nmap -p <enter port number> -sV {to get the version} ip address

Which command is used to select the desired database in Redis?
**SELECT** is a Redis command used to select a specific database on the Redis server. Redis has 16 databases by default (numbers 0–15), and this command allows us to move to the desired database to store or retrieve data

Which command is used to obtain all the keys in a database?

keys *

get {flag} 

