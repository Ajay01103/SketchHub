import {
  combineReducers,
  configureStore,
  type Middleware,
  type ReducersMapObject,
} from "@reduxjs/toolkit"
import {
  type TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from "react-redux"
import { apis } from "./api"
import { slices } from "./slices"

export type RootState = ReturnType<typeof rootReducer>

const rootReducer = combineReducers({
  ...slices,
  ...apis.reduce((acc, api) => {
    acc[api.reducerPath] = api.reducer
    return acc
  }, {} as ReducersMapObject),
})

export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDM) =>
      getDM().concat(...apis.map((a) => a.middleware as Middleware)),
    preloadedState,
    // devTools: process.env.NODE_ENV !== "production"
  })
}

export const store = makeStore()
export type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore["dispatch"]

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
export const useAppDispatch = () => useDispatch<AppDispatch>()
