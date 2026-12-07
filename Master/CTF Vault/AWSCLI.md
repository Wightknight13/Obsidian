aws --endpoint=http://s3.thetoppers.htb s3 ls s3://thetoppers.htb

We can also use the ls command to list objects and common prefixes under the specified bucket.

```
aws configure
aws --endpoint=http://s3.thetoppers.htb s3 ls
aws --endpoint=http://s3.thetoppers.htb s3 ls s3://thetoppers.htb
```