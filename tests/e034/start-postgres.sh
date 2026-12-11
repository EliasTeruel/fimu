#!/bin/sh
set -eu
umask 077
head -c 48 /dev/urandom | base64 > /tmp/e034b-password
export POSTGRES_PASSWORD_FILE=/tmp/e034b-password
exec /usr/local/bin/docker-entrypoint.sh postgres -c listen_addresses=
