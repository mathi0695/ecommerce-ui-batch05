import {configureStore} from "@reduxjs/toolkit"
import HomeReducer from "./HomeSlice"

const homePageStore = configureStore({
        reducer:{
            home:HomeReducer
        }
})
export default homePageStore