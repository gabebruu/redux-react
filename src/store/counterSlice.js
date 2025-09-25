import { createSlice } from "@reduxjs/toolkit"; // counterSlice - **Immer é a tecnologia que ta por tras da parada

const counterSlice = createSlice({
	name: "counter",
	initialState: { value: 0 },
	reducers: {
		increment: (state) => { // incrementa 1
			state.value += 1;
		},
		decrement: (state) => { // diminui 1
			state.value -= 1;
		},
	},
});

export const { increment, decrement } = counterSlice.actions; // 
export default counterSlice.reducer;