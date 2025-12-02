#!/usr/bin/env bash

set -e

# If the WWW_USER environment variable is set, run the permission logic
if [ ! -z "$WWW_USER" ]; then
    # Get the current UID and GID of the www-data user
    EXISTING_UID=$(id -u www-data)
    EXISTING_GID=$(id -g www-data)

    # If the existing UID/GID do not match the host's UID/GID, change them
    if [ "$WWW_USER" != "$EXISTING_UID" ] || [ "$WWW_GROUP" != "$EXISTING_GID" ]; then
        echo "Changing www-data UID to $WWW_USER and GID to $WWW_GROUP"
        # Change the group ID first, in case the GID is already taken by the user
        groupmod -o -g $WWW_GROUP www-data
        # Change the user ID
        usermod -o -u $WWW_USER -g $WWW_GROUP www-data
    fi
fi

# Execute the original command for the container (e.g., start php-fpm)
exec "$@"