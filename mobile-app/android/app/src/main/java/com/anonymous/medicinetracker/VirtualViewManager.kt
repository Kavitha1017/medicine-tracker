package com.anonymous.medicinetracker

import android.view.View
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp

class VirtualViewManager : SimpleViewManager<View>() {
    companion object {
        const val REACT_CLASS = "RCTVirtualView"
    }

    override fun getName() = REACT_CLASS

    override fun createViewInstance(reactContext: ThemedReactContext): View {
        return View(reactContext).apply {
            isClickable = true
        }
    }

    @ReactProp(name = "renderState")
    fun setRenderState(view: View, state: Int) {
        view.visibility = when (state) {
            1 -> View.VISIBLE   // Rendered
            2 -> View.INVISIBLE // Hidden
            else -> View.VISIBLE
        }
    }

    @ReactProp(name = "onModeChange")
    fun setOnModeChange(view: View, enabled: Boolean) {
        // Event setup handled by React Native
    }
}