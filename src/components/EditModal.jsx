import { useEffect, useState } from 'react';
import CustomModal from './CustomModal';

const RenderModalHeader = ({ ModalHeading }) => {
  return (
    <h5 className="modal-title" id="createLeadModalLabel">
      {ModalHeading}
    </h5>
  );
};

const RenderModalFooter = ({ closeModal, handleSubmit }) => {
  return (
    <div className="two-btn">
      <button
        type="button"
        onClick={closeModal}
        className="btn-common close "
        data-bs-dismiss="modal"
      >
        Close
      </button>
      <button
        type="submit"
        className="save btn-common green-btn"
        data-bs-dismiss="modal"
        onClick={handleSubmit}
      >
        Save
      </button>
    </div>
  );
};

const RenderModalBody = ({
  editData,
  closeModal,
  formConfig,
  handlePatch,
  handlePost,
}) => {
  const Fields = {};
  formConfig.forEach(({ key }) => {
    Fields[key] = { value: editData?.[key] || '', error: '' };
  });

  const [Data, setData] = useState(Fields);

  useEffect(() => {
    setData(Fields);
  }, [editData]);

  const validate = (field) => {
    let isErrorOccurred = false;

    const currentDetails = { ...Data };
    const valueValidation = formConfig
      ?.find((e) => e?.key === field)
      ?.handleValidation(
        currentDetails[field]?.value,

        formConfig.find(({ key }) => key === field)?.label ||
          field.toLowerCase().charAt(0).toUpperCase() +
            field.toLowerCase().slice(1),
      );

    if (valueValidation) {
      currentDetails[field].error = valueValidation;

      isErrorOccurred = true;
    } else {
      currentDetails[field].error = '';
    }

    setData(currentDetails);
    return isErrorOccurred;
  };

  const handleClick = () => {
    let isErrorOccurred;

    formConfig?.forEach(({ key }) => {
      if (validate(key)) {
        isErrorOccurred = validate(key);
      }
    });

    if (isErrorOccurred) {
      return;
    }

    let newData = {};

    Object.keys(Data)?.map(
      (Key) => (newData = { ...newData, [Key]: Data[Key]?.value }),
    );

    if (editData) {
      handlePatch({ id: editData?._id, value: newData });
    } else {
      handlePost({ value: newData });
    }
  };

  const handleChange = (value, field) => {
    const currentData = { ...Data };

    currentData[field].value = value;

    currentData[field].error = '';

    const isErrorOccurred = validate(field);

    if (isErrorOccurred) return;

    setData(currentData);
  };

  const arrayOfArrays = [];

  for (let i = 0; i < formConfig.length; i += 2) {
    arrayOfArrays.push([formConfig[i], formConfig[i + 1]]);
  }

  return (
    <>
      <div className="modal-body">
        <div className="lead-form">
          {arrayOfArrays?.map((fieldArray) => (
            <div className="mb-3">
              <div className="permInputs row ">
                {fieldArray
                  ?.filter((e) => e !== undefined)
                  ?.map(({ key, label, options, ...rest }) => (
                    <>
                      <div className="col">
                        <div className="form-floating desig-inp">
                          {options ? (
                            <select
                              className="form-control"
                              id="floatingName"
                              placeholder="Ronald"
                              onChange={({ target: { value } }) => {
                                handleChange(value, key);
                              }}
                              value={Data[key]?.value}
                              {...rest}
                            >
                              {options?.map(({ key, value }) => (
                                <option value={value}>{key}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type="text"
                              className="form-control"
                              id="floatingName"
                              placeholder="Ronald"
                              onChange={({ target: { value } }) =>
                                handleChange(value, key)
                              }
                              value={Data[key]?.value}
                              {...rest}
                            />
                          )}
                          <label for="floatingInput">
                            {label}
                            <span>*</span>
                          </label>
                        </div>

                        {Data?.[key]?.error && (
                          <small className="text-danger ms-1">
                            {Data?.[key]?.error}
                          </small>
                        )}
                      </div>
                      {fieldArray?.filter((e) => e !== undefined)?.length <=
                        1 && <div class="col"></div>}
                    </>
                  ))}
              </div>
            </div>
          ))}
          <RenderModalFooter
            closeModal={closeModal}
            handleSubmit={handleClick}
          />
        </div>
      </div>
    </>
  );
};

const AddEditModal = ({
  closeModal,
  show,
  formConfig,
  editData,
  handlePatch,
  handlePost,
  ModalHeading,
}) => {
  return (
    <CustomModal
      show={show}
      closeModal={closeModal}
      header={<RenderModalHeader ModalHeading={ModalHeading} />}
      body={
        <RenderModalBody
          formConfig={formConfig}
          editData={editData}
          handlePost={handlePost}
          handlePatch={handlePatch}
          closeModal={closeModal}
        />
      }
    />
  );
};

export default AddEditModal;
