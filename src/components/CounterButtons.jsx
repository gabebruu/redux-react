import { useDispatch } from "react-redux";
import { increment, decrement } from "../store/counterSlice";
export default function CounterButtons () {
	const dispatch = useDispatch();
	return (
		<>
			<div className="flex gap-6 mt-4">
				<button className="px-6 py-3 text-2xl font-bold bg-pink-500 hover:bg-purple-700 rounded-lg shadow-lg transition"
				onClick = {() => dispatch(increment())} >+</button>

				<button className="px-6 py-3 text-2xl font-bold bg-gray-600 hover:bg-purple-700 rounded-lg shadow-lg transition"
				 onClick={() => dispatch(decrement())} >-</button>
			</div>
		</>
	);
}