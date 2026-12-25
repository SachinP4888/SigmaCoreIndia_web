import { Plus, Trash2 } from "lucide-react";

function DynamicFieldList({

    title,

    fields,

    setFields,

    placeholderKey = "Property",

    placeholderValue = "Value"

}) {

    const handleChange = (index, field, value) => {

        const updated = [...fields];

        updated[index][field] = value;

        setFields(updated);

    };

    const handleAdd = () => {

        setFields([

            ...fields,

            {
                key: "",
                value: ""
            }

        ]);

    };

    const handleDelete = (index) => {

        const updated = fields.filter((_, i) => i !== index);

        setFields(updated);

    };

    return (

        <div className="form-card">

            <h2>

                {title}

            </h2>

            {

                fields.map((item, index) => (

                    <div
                        key={index}
                        className="dynamic-row"
                    >

                        <input

                            type="text"

                            placeholder={placeholderKey}

                            value={item.key}

                            onChange={(e) =>
                                handleChange(
                                    index,
                                    "key",
                                    e.target.value
                                )
                            }

                        />

                        <input

                            type="text"

                            placeholder={placeholderValue}

                            value={item.value}

                            onChange={(e) =>
                                handleChange(
                                    index,
                                    "value",
                                    e.target.value
                                )
                            }

                        />

                        <button

                            type="button"

                            className="dynamic-delete"

                            onClick={() => handleDelete(index)}

                        >

                            <Trash2 size={18} />

                        </button>

                    </div>

                ))

            }

            <button

                type="button"

                className="dynamic-add"

                onClick={handleAdd}

            >

                <Plus size={18} />

                Add Row

            </button>

        </div>

    );

}

export default DynamicFieldList;