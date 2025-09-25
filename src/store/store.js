import { configureStore } from "@reduxjs/toolkit"; /* importação do redux, declaração do config store, no counter Slice(...) */
import counterSlice from "./counterSlice";

export const store = configureStore({
	reducer: {
		counter: counterSlice
	}
});