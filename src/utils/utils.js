import useAlertReducer from '../store/AlertReducer';

export const getInitials = (fullName) => {
  const nameParts = fullName?.split(' ');
  if (nameParts && nameParts.length > 0) {
    const firstName = nameParts[0];
    const lastName = nameParts[1];
    const initials = (
      firstName.charAt(0) + (lastName ? lastName.charAt(0) : '')
    ).toUpperCase();
    return initials;
  }
};

export function downloadFile({ link, fileName }) {
  if (!link) {
    const { error } = useAlertReducer.getState();
    error('Invalid link provided for download.');
    return; // Exit function if link is invalid
  }
  const url = link;
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url); // Release the object URL
  document.body.removeChild(a); // Remove the anchor element
}
