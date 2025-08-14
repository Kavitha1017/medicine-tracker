package com.anonymous.medicinetracker

// ... (keep existing imports)

class MainApplication : Application(), ReactApplication {
    override val reactNativeHost: ReactNativeHost =
        ReactNativeHostWrapper(
            this,
            object : DefaultReactNativeHost(this) {
                override fun getPackages(): List<ReactPackage> {
                    val packages = PackageList(this).packages.toMutableList()
                    packages.add(VirtualViewPackage()) // Add this line
                    return packages
                }

                // ... (keep rest of existing code)
            }
        )

    // ... (keep rest of existing code)
}