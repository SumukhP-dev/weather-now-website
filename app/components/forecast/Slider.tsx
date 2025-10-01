import * as React from "react";
import { Range } from "react-range";
import { useStore } from "../../../lib/store.tsx";

export default class Slider extends React.Component {
  state = { values: [24] };

  // Runs on drag (local) – no API calls here
  handleChange = (values: number[]) => {
    this.setState({ values });
  };

  // Runs once when released – safe to update global state & trigger API
  handleFinalChange = (values: number[]) => {
    this.setState({ values });
    useStore.setState({ position: values }); // triggers your fetch
    // console.log("newPosition committed: ", values);
  };

  render() {
    return (
      <div className="p-10 flex justify-center w-full">
        <Range
          step={1}
          min={1}
          max={24}
          values={this.state.values}
          onChange={this.handleChange} // live dragging
          onFinalChange={this.handleFinalChange} // only fires on release
          renderTrack={({ props, children }) => (
            <div
              {...props}
              style={{
                ...props.style,
                height: "6px",
                width: "90%",
                backgroundColor: "#ccc",
              }}
            >
              {children}
            </div>
          )}
          renderThumb={({ props }) => (
            <div
              {...props}
              style={{
                ...props.style,
                height: "42px",
                width: "42px",
                backgroundColor: "#999",
              }}
            />
          )}
        />
      </div>
    );
  }
}
