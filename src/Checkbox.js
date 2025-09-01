import React, { useState } from "react";

const initialState = {
  fruits: {
    apple: false,
    mango: false,
    orange: false,
  },
  vegetables: {
    carrot: false,
    beetroot: false,
    cucumber: false,
  },
};

const Checkbox = () => {
  const [checked, setChecked] = useState(initialState);

  const isAllChecked = () => {
    return Object.values(checked).every((group) =>
      Object.values(group).every(Boolean)
    );
  };

  const handleSelectAll = () => {
    const newState = {};
    const newValue = !isAllChecked();

    for (let group in checked) {
      newState[group] = {};
      for (let item in checked[group]) {
        newState[group][item] = newValue;
      }
    }

    setChecked(newState);
  };

  const isGroupChecked = (group) => {
    return Object.values(checked[group]).every(Boolean);
  };

  const handleGroupChange = (group) => {
    const newValue = !isGroupChecked(group);
    setChecked((prev) => ({
      ...prev,
      [group]: Object.fromEntries(
        Object.keys(prev[group]).map((item) => [item, newValue])
      ),
    }));
  };

  const handleItemChange = (group, item) => {
    setChecked((prev) => ({
      ...prev,
      [group]: {
        ...prev[group],
        [item]: !prev[group][item],
      },
    }));
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Nested Checkbox Example</h2>
      <label>
        <input
          type="checkbox"
          checked={isAllChecked()}
          onChange={handleSelectAll}
        />
        Select All
      </label>

      <div style={{ marginLeft: 20, marginTop: 10 }}>
        {/* Fruits */}
        <div>
          <label>
            <input
              type="checkbox"
              checked={isGroupChecked("fruits")}
              onChange={() => handleGroupChange("fruits")}
            />
            Fruits
          </label>
          <div style={{ marginLeft: 20 }}>
            {Object.entries(checked.fruits).map(([item, value]) => (
              <div key={item}>
                <label>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => handleItemChange("fruits", item)}
                  />
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Vegetables */}
        <div style={{ marginTop: 10 }}>
          <label>
            <input
              type="checkbox"
              checked={isGroupChecked("vegetables")}
              onChange={() => handleGroupChange("vegetables")}
            />
            Vegetables
          </label>
          <div style={{ marginLeft: 20 }}>
            {Object.entries(checked.vegetables).map(([item, value]) => (
              <div key={item}>
                <label>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => handleItemChange("vegetables", item)}
                  />
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkbox;
