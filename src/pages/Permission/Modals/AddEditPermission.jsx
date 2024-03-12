import { useEffect, useState } from 'react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';
import CustomModal from '../../../components/CustomModal';
// import icon from '../../../assets/images/icon-chevToggle.svg';
import '../../../design/scss/add-permissions.scss';

/* eslint-disable react/prop-types */
export function PermissionModal({
  showModal,
  closeModal,
  permissionArray,
  setPermissionArray,
  permissionsList,
  addPermission,
  addEditLoading,
  updatePermission,
}) {
  const [mainLabelsToggle, setMainLabelsToggle] = useState([]);

  const [designationDetails, setDesignationDetails] = useState({
    name: '',
    description: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setPermissionArray([]);
    if (showModal?._id) {
      setDesignationDetails({
        name: showModal?.name,
        description: showModal?.description,
      });
      setPermissionArray(showModal?.permissions);
    }
  }, [showModal]);

  const validate = (tempData = designationDetails) => {
    const newErrors = {};
    if (!tempData?.name) {
      newErrors.name = 'Designation Name is required';
    }
    if (!tempData?.description) {
      newErrors.description = 'Description is required';
    }
    setErrors(newErrors);
    return newErrors;
  };

  const handleChange = (value, key) => {
    const tempData = structuredClone(designationDetails);
    tempData[key] = value;
    if (Object.keys(errors).length) validate(tempData);
    setDesignationDetails(tempData);
  };

  const handleClick = () => {
    const newErrors = validate();
    if (!Object.keys(newErrors).length) {
      if (showModal?._id) {
        updatePermission({
          id: showModal?._id,
          formData: {
            name: designationDetails?.name,
            description: designationDetails?.description,
            permissions: permissionArray,
            // isVisible: true,
          },
        });
      } else
        addPermission({
          formData: {
            name: designationDetails?.name,
            description: designationDetails?.description,
            permissions: permissionArray,
            // isVisible: true,
          },
        });
    }
  };

  // function for handling sub permissions
  const handleSubPermissions = (
    field,
    require,
    checked,
    permissions,
    name,
    either,
  ) => {
    if (checked) {
      setPermissionArray([
        ...permissionArray.filter(
          (prms) =>
            !permissions.some((e) => e.name === either && e._id === prms),
        ),
        field,
        ...permissions
          .filter(({ name }) => require.some((each) => each === name))
          .map(({ _id }) => _id),
        ...permissions
          .filter(({ name }) => {
            const requirePermission = permissions.filter((e) =>
              require.some((each) => each === e.name),
            );
            const filteredPermissions = permissions.filter((eachPermission) =>
              requirePermission.some((prms) =>
                prms.require.some((eachP) => eachP === eachPermission.name),
              ),
            );
            return filteredPermissions.some((each) => each.name === name);
          })
          .map(({ _id }) => _id),
      ]);
    } else {
      setPermissionArray([
        ...permissionArray
          .filter((each) => each !== field)
          .filter(
            (each) =>
              !permissions.some(
                ({ require, _id }) => each === _id && require.includes(name),
              ),
          ),
      ]);
    }
  };
  // function for handling main permissions
  const handleMainPermissions = (checked, primaryField, index, isSubModule) => {
    if (checked) {
      setMainLabelsToggle([...mainLabelsToggle, index]);
      if (isSubModule) {
        const permissionsToAdd = permissionsList
          .find((e) => e.subModules.some(({ _id }) => _id === primaryField))
          .subModules.find(({ _id }) => _id === primaryField);

        let eitherFound = false;

        const newPermissions = permissionsToAdd.permissions
          .map(({ _id, either }) => {
            if (either && !eitherFound) {
              eitherFound = true;
              return _id;
            }
            return either ? null : _id;
          })
          .filter((e) => e);

        setPermissionArray([...permissionArray, ...newPermissions]);
      } else {
        let eitherFound = false;

        const filterEither = (arr) => {
          const newPermissions = arr
            .map(({ _id, either }) => {
              if (either && !eitherFound) {
                eitherFound = true;
                return _id;
              }
              return either ? null : _id;
            })
            .filter((e) => e);
          return newPermissions;
        };

        setPermissionArray([
          ...permissionArray,
          ...filterEither(
            permissionsList.find(({ _id }) => _id === primaryField)
              ?.permissions ?? [],
          ),
          ...(
            permissionsList.find(({ _id }) => _id === primaryField)
              ?.subModules ?? []
          ).flatMap((subModule) => filterEither(subModule.permissions)),
        ]);
      }
    } else if (isSubModule) {
      setPermissionArray([
        ...permissionArray.filter(
          (eachPermission) =>
            !permissionsList
              .find((e) => e.subModules.some(({ _id }) => _id === primaryField))
              .subModules.find(({ _id }) => _id === primaryField)
              .permissions.map(({ _id }) => _id)
              .some((each) => each === eachPermission),
        ),
      ]);
    } else
      setPermissionArray([
        ...permissionArray.filter(
          (eachPermission) =>
            ![
              ...permissionsList
                .find(({ _id }) => _id === primaryField)
                .permissions.map(({ _id }) => _id),
              ...permissionsList
                .find((each) => each._id === primaryField)
                .subModules.flatMap((subModule) =>
                  subModule.permissions.map(({ _id }) => _id),
                ),
            ].some((each) => each === eachPermission),
        ),
      ]);
  };

  const renderHeader = () => (
    <>
      <h1 className="modal-title fs-5" id="addpermissonModalLabel">
        Add Designation and Permission
      </h1>
      {/* <button
        type="button"
        className="btn-close"
        data-bs-dismiss="modal"
        aria-label="Close"
      ></button> */}
    </>
  );

  const renderBody = () => (
    <div className="modal-body">
      <div className="addPermissions">
        <form action="#">
          <div className="permInputs">
            <div className="form-floating desig-inp">
              <input
                type="text"
                className="form-control"
                id="floatingName"
                placeholder="Name"
                value={designationDetails?.name}
                onChange={({ target: { value } }) =>
                  handleChange(value, 'name')
                }
              />
              <label htmlFor="floatingInput">Designation name *</label>
              <span className="error-txt form-error">{errors?.name}</span>
            </div>
            <div className="form-floating desc-input">
              <input
                type="text"
                className="form-control"
                id="floatingDesc"
                placeholder="Description"
                value={designationDetails?.description}
                onChange={({ target: { value } }) =>
                  handleChange(value, 'description')
                }
              />
              <label htmlFor="floatingPassword">Description *</label>
              <span className="error-txt form-error">
                {errors?.description}
              </span>
            </div>
          </div>
          {permissionsList?.map(
            (
              {
                _id: primaryField,
                label: primaryFieldLabel,
                permissions,
                subModules,
              },
              index,
            ) => (
              <div className="permCheck-item">
                <div className={subModules.length ? 'module-cover' : ''}>
                  <div
                    className="permCheckWrp"
                    key={primaryField}
                    onClick={() =>
                      setMainLabelsToggle(
                        mainLabelsToggle.includes(index)
                          ? mainLabelsToggle.filter((e) => e !== index)
                          : [...mainLabelsToggle, index],
                      )
                    }
                    type="button"
                  >
                    <div className="title">{primaryFieldLabel}</div>
                    {/* <label className="switch">
                      <input
                        type="checkbox"
                        checked={
                          permissions?.some((each) =>
                            permissionArray?.includes(each._id),
                          ) ||
                          subModules
                            .flatMap((subModule) =>
                              subModule.permissions.map(({ _id }) => _id),
                            )
                            .some((each) => permissionArray?.includes(each))
                        }
                        onChange={({ target: { checked } }) =>
                          handleMainPermissions(checked, primaryField, index)
                        }
                      />

                      <span className="slider round" />
                    </label> */}

                    <span className="toggleSwitch">
                      <span className="togglerCheckbox">
                        <input
                          type="checkbox"
                          name="toggleD"
                          id="toggleD"
                          checked={
                            permissions?.some((each) =>
                              permissionArray?.includes(each._id),
                            ) ||
                            subModules
                              .flatMap((subModule) =>
                                subModule.permissions.map(({ _id }) => _id),
                              )
                              .some((each) => permissionArray?.includes(each))
                          }
                          onChange={({ target: { checked } }) =>
                            handleMainPermissions(checked, primaryField, index)
                          }
                        />
                        <label className="checkLabel" />
                      </span>
                    </span>
                    <button
                      type="button"
                      className={`btn btn-toggle ${
                        mainLabelsToggle.includes(index) ? 'show' : ''
                      }`}
                    >
                      <span className="icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13.156"
                          height="13.156"
                          viewBox="0 0 13.156 13.156"
                          className="collapse-arrow"
                        >
                          <g
                            id="vuesax_linear_arrow-right"
                            data-name="vuesax/linear/arrow-right"
                            transform="translate(265.156 -300) rotate(90)"
                          >
                            <g id="arrow-right" transform="translate(300 252)">
                              <path
                                id="Vector"
                                d="M0,8.683,3.574,5.109a1.088,1.088,0,0,0,0-1.535L0,0"
                                transform="translate(4.884 2.236)"
                                fill="none"
                                stroke="#868991"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="1.5"
                              />
                              <path
                                id="Vector-2"
                                data-name="Vector"
                                d="M0,0H13.156V13.156H0Z"
                                transform="translate(13.156 13.156) rotate(180)"
                                fill="none"
                                opacity="0"
                              />
                            </g>
                          </g>
                        </svg>
                      </span>
                    </button>
                  </div>

                  <div
                    className={`collapse ${
                      mainLabelsToggle.includes(index) ? 'show' : ''
                    }`}
                    id="collapseTarget"
                  >
                    <div className="permInnerItems">
                      <div className="permCheck-item level_2">
                        {subModules.map(
                          (
                            {
                              label: subModuleLabel,
                              _id: subModuleField,
                              permissions,
                            },
                            subModuleIndex,
                          ) => (
                            <div className="permCheck-item level_3">
                              <div
                                className="permCheckWrp"
                                key={subModuleField}
                                onClick={() =>
                                  setMainLabelsToggle(
                                    mainLabelsToggle.find(
                                      (e) => e === `${index}-${subModuleIndex}`,
                                    )
                                      ? mainLabelsToggle.filter(
                                          (e) =>
                                            e !== `${index}-${subModuleIndex}`,
                                        )
                                      : [
                                          ...mainLabelsToggle,
                                          `${index}-${subModuleIndex}`,
                                        ],
                                  )
                                }
                                type="button"
                              >
                                <span>{subModuleLabel}</span>
                                <span className="toggleSwitch">
                                  <span className="togglerCheckbox">
                                    <input
                                      type="checkbox"
                                      checked={permissions?.some((each) =>
                                        permissionArray?.includes(each._id),
                                      )}
                                      onChange={({ target: { checked } }) =>
                                        handleMainPermissions(
                                          checked,
                                          subModuleField,
                                          `${index}-${subModuleIndex}`,
                                          true,
                                        )
                                      }
                                    />
                                    <label className="checkLabel" />
                                  </span>
                                </span>

                                {/* 
                                <span className="">
                                  <span className="togglerCheckbox">
                                    <input
                                      type="checkbox"
                                      name="toggleD"
                                      id="toggleD"
                                      checked={
                                        permissions?.some((each) =>
                                          permissionArray?.includes(each._id),
                                        ) ||
                                        subModules
                                          .flatMap((subModule) =>
                                            subModule.permissions.map(
                                              ({ _id }) => _id,
                                            ),
                                          )
                                          .some((each) =>
                                            permissionArray?.includes(each),
                                          )
                                      }
                                      onChange={({ target: { checked } }) =>
                                        handleMainPermissions(
                                          checked,
                                          primaryField,
                                          index,
                                        )
                                      }
                                    />
                                    <label
                                      for="toggleD"
                                      className="checkLabel"
                                    ></label>
                                  </span>
                                </span> */}
                                <button
                                  type="button"
                                  className={`btn btn-toggle${
                                    mainLabelsToggle.includes(
                                      `${index}-${subModuleIndex}`,
                                    )
                                      ? 'show'
                                      : ''
                                  }`}
                                >
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="13.156"
                                    height="13.156"
                                    viewBox="0 0 13.156 13.156"
                                    className="collapse-arrow"
                                  >
                                    <g
                                      id="vuesax_linear_arrow-right"
                                      data-name="vuesax/linear/arrow-right"
                                      transform="translate(265.156 -300) rotate(90)"
                                    >
                                      <g
                                        id="arrow-right"
                                        transform="translate(300 252)"
                                      >
                                        <path
                                          id="Vector"
                                          d="M0,8.683,3.574,5.109a1.088,1.088,0,0,0,0-1.535L0,0"
                                          transform="translate(4.884 2.236)"
                                          fill="none"
                                          stroke="#868991"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                          strokeWidth="1.5"
                                        />
                                        <path
                                          id="Vector-2"
                                          data-name="Vector"
                                          d="M0,0H13.156V13.156H0Z"
                                          transform="translate(13.156 13.156) rotate(180)"
                                          fill="none"
                                          opacity="0"
                                        />
                                      </g>
                                    </g>
                                  </svg>
                                </button>
                              </div>
                              <div
                                className={`collapse ${
                                  mainLabelsToggle.includes(
                                    `${index}-${subModuleIndex}`,
                                  )
                                    ? 'show ps-0 pe-0'
                                    : ''
                                }`}
                                id="collapseTarget"
                              >
                                {!!permissions.length && (
                                  <div className="collapse-inner subModule-inner">
                                    <div className="permcheck-subitems row">
                                      {permissions?.map(
                                        ({
                                          _id: field,
                                          label,
                                          require,
                                          name,
                                          either = null,
                                        }) => (
                                          <div
                                            className="col-xl-4 col-md-6"
                                            key={`${field}${primaryField}`}
                                          >
                                            <div className="permCheckWrp">
                                              {label.length >= 16 ? (
                                                <OverlayTrigger
                                                  placement="bottom"
                                                  overlay={
                                                    <Tooltip id={label}>
                                                      {' '}
                                                      {label}
                                                    </Tooltip>
                                                  }
                                                >
                                                  <span className="ellipsis">
                                                    {label}
                                                  </span>
                                                </OverlayTrigger>
                                              ) : (
                                                <span>{label}</span>
                                              )}

                                              <span className="toggleSwitch">
                                                <span className="togglerCheckbox">
                                                  <input
                                                    type="checkbox"
                                                    checked={permissionArray?.includes(
                                                      field,
                                                    )}
                                                    onChange={({
                                                      target: { checked },
                                                    }) =>
                                                      handleSubPermissions(
                                                        field,
                                                        require,
                                                        checked,
                                                        permissions,
                                                        name,
                                                        either,
                                                      )
                                                    }
                                                  />
                                                  <label className="checkLabel" />
                                                </span>
                                              </span>
                                            </div>
                                          </div>
                                        ),
                                      )}
                                    </div>
                                  </div>
                                )}
                              </div>
                            </div>
                          ),
                        )}
                        {!!permissions.length && (
                          <div className="collapse-inner">
                            <div className="permcheck-subitems row">
                              {permissions?.map(
                                ({
                                  _id: field,
                                  label,
                                  require,
                                  name,
                                  either = null,
                                }) => (
                                  <div
                                    className="col-xl-4 col-md-6"
                                    key={`${field}${primaryField}`}
                                  >
                                    <div className="permCheckWrp">
                                      {label.length >= 16 ? (
                                        <OverlayTrigger
                                          placement="bottom"
                                          overlay={
                                            <Tooltip id={label}>
                                              {' '}
                                              {label}
                                            </Tooltip>
                                          }
                                        >
                                          <span className="title">{label}</span>
                                        </OverlayTrigger>
                                      ) : (
                                        <span className="title">{label}</span>
                                      )}

                                      <label className="switch d-none">
                                        <input
                                          type="checkbox"
                                          checked={permissionArray?.includes(
                                            field,
                                          )}
                                          onChange={({ target: { checked } }) =>
                                            handleSubPermissions(
                                              field,
                                              require,
                                              checked,
                                              permissions,
                                              name,
                                              either,
                                            )
                                          }
                                        />
                                        <span className="slider round" />
                                      </label>

                                      <span className="toggleSwitch">
                                        <span className="togglerCheckbox">
                                          <input
                                            type="checkbox"
                                            checked={permissionArray?.includes(
                                              field,
                                            )}
                                            onChange={({
                                              target: { checked },
                                            }) =>
                                              handleSubPermissions(
                                                field,
                                                require,
                                                checked,
                                                permissions,
                                                name,
                                                either,
                                              )
                                            }
                                          />
                                          <label className="checkLabel" />
                                        </span>
                                      </span>
                                    </div>
                                  </div>
                                ),
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ),
          )}
        </form>
      </div>
    </div>
  );
  const renderFooter = () => (
    <div className="modal-footer">
      <button
        type="button"
        className="btn btn-outline"
        data-bs-dismiss="modal"
        onClick={closeModal}
      >
        Close
      </button>
      <button type="button" className="btn btn-primary" onClick={handleClick}>
        {addEditLoading ? 'Loading...' : 'Save changes'}
      </button>
    </div>
  );
  return (
    <CustomModal
      className="modal fade addPermissionMod show"
      dialgName="custom-mod custom-mod-xl modal-dialog modal-dialog-centered modal-dialog-scrollable"
      // createModal
      show={!!showModal}
      closeModal={() => closeModal(null)}
      body={renderBody()}
      footer={renderFooter()}
      header={renderHeader()}
    />
  );
}
