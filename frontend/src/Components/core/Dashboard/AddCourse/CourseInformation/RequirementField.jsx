
import { useState, useEffect } from "react";
import { useWatch } from "react-hook-form";

const RequirementField = ({
  name,
  label,
  register,
  errors,
  setValue,
  getValues,
  control,
}) => {
  const [requirement, setRequirement] = useState("");

  // Read requirements directly from React Hook Form
  const watchedRequirements = useWatch({
    control,
    name,
  });

  const requirementList = Array.isArray(watchedRequirements)
    ? watchedRequirements
    : [];

  // Register the field
  useEffect(() => {
    register(name, {
      required: true,
      validate: (value) =>
        Array.isArray(value) && value.length > 0,
    });
  }, [register, name]);

  // Add requirement
  const handleAddRequirement = () => {
    const trimmedRequirement = requirement.trim();

    if (!trimmedRequirement) return;

    const currentRequirements = getValues(name) || [];

    setValue(
      name,
      [...currentRequirements, trimmedRequirement],
      {
        shouldValidate: true,
        shouldDirty: true,
      }
    );

    setRequirement("");
  };

  // Remove requirement
  const handleRemoveRequirement = (index) => {
    const currentRequirements = getValues(name) || [];

    const updatedRequirements = currentRequirements.filter(
      (_, i) => i !== index
    );

    setValue(name, updatedRequirements, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  return (
    <div className="flex flex-col gap-2">

      {/* Label */}
      <label htmlFor={name} className="text-richblack-5">
        {label}
        <sup className="text-pink-200">*</sup>
      </label>

      {/* Input */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          id={name}
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddRequirement();
            }
          }}
          placeholder="Enter a requirement"
          className="w-full"
        />

        <button
          type="button"
          onClick={handleAddRequirement}
          className="font-semibold text-yellow-50"
        >
          Add
        </button>
      </div>

      {/* Requirement List */}
      {requirementList.length > 0 && (
        <ul className="mt-3 space-y-3">
          {requirementList.map((item, index) => (
            <li
              key={`${index}-${item}`}
              className="flex items-center justify-between gap-3 text-richblack-5"
            >
              <span className="break-all">{item}</span>

              <button
                type="button"
                onClick={() => handleRemoveRequirement(index)}
                className="text-xs text-pure-greys-300 hover:text-pink-200"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Validation Error */}
      {errors[name] && (
        <span className="text-sm text-pink-200">
          {label} is required
        </span>
      )}

    </div>
  );
};

export default RequirementField;
