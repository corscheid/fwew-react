BUILD_DATE = $(shell date +"%Y-%m-%d")
GIT_BRANCH = $(shell git rev-parse --abbrev-ref HEAD)
COMMIT_SHA = $(shell git rev-parse --short HEAD)
OUTPUT_APK = ./apk
OUTPUT_AAB = ./aab

export EXPO_PUBLIC_GIT_BRANCH      = $(GIT_BRANCH)
export EXPO_PUBLIC_GIT_COMMIT_HASH = $(COMMIT_SHA)
export NODE_ENV=development

default: build

build:
	eas build -p android -e preview --local --output="$(OUTPUT_APK)/fwew-react-$(GIT_BRANCH)-$(BUILD_DATE)-$(COMMIT_SHA).apk"

build-prod:
	eas build -p android -e production --local --output="$(OUTPUT_AAB)/fwew-react-$(GIT_BRANCH)-$(BUILD_DATE)-$(COMMIT_SHA).aab"

build-remote:
	eas build -p android -e preview

build-prod-remote:
	eas build -p android -e production

build-web:
	pnpm build

run:
	pnpm start

run-better:
	pnpm start --clear --tunnel

run-offline:
	pnpm start --offline
