ANDROID_TARGETS := android-sync android-open android-debug android-run \
                   android-setup android-doctor android-emulator android-devices \
                   android-install android-logs android-clean

.PHONY: $(ANDROID_TARGETS)

android-sync:
	npm run android:sync

android-open: android-sync
android-run: android-install
android-install: android-debug

$(filter-out android-sync,$(ANDROID_TARGETS)):
	bash scripts/android.sh $(@:android-%=%)
