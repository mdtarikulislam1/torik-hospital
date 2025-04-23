import Swal from 'sweetalert2'

export const getdoctors = () => {
  const doctors = localStorage.getItem('doctors');
  if (doctors) return JSON.parse(doctors);
  return [];
};

export const addDoctor = doctor => {
  const doctors = getdoctors();
  const exit = doctors.find(d => d.id === doctor.id);

  if (exit) {
    Swal.fire({
      icon: 'error',
      title: `Oops...`,
      text: `${doctor.name} is already in your list!`,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2000,
      customClass: {
        popup: 'rounded-xl shadow-lg',
        title: 'text-red-600 font-semibold',
        content: 'text-gray-600',
      }
    });
    return;
  }

 
  doctors.push(doctor);
  localStorage.setItem('doctors', JSON.stringify(doctors));

  Swal.fire({
    icon: 'success',
    title: `Doctor ${doctor.name} Added!`,
    text: `${doctor.name} has been successfully booked.`,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2000,
    customClass: {
      popup: 'rounded-xl shadow-lg',
      title: 'text-green-600 font-semibold',
      content: 'text-gray-600',
    }
  });
};

export const deleteDoctor = doctor => {
  const doctors = getdoctors();
  const deletedDoctor = doctors.filter(d => d.id !== doctor.id);

// console.log(doctors)
// console.log(deletedDoctor)
 
  localStorage.setItem('doctors', JSON.stringify(deletedDoctor));

  Swal.fire({
    icon: 'success',
    title: `Doctor ${doctor.name} Deleted!`,
    text: `${doctor.name} has been successfully Deleted.`,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2000,
    customClass: {
      popup: 'rounded-xl shadow-lg',
      title: 'text-green-600 font-semibold',
      content: 'text-gray-600',
    }
  });
  return deletedDoctor
};

