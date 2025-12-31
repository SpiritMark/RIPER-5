
document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let students = [
        { id: 1, name: '张三', age: 18, grade: '高三' },
        { id: 2, name: '李四', age: 17, grade: '高二' },
    ];
    let filteredStudents = [...students];
    let editingStudentId = null;

    // --- DOM Elements ---
    const studentTableBody = document.getElementById('studentTableBody');
    const addStudentBtn = document.getElementById('addStudentBtn');
    const modal = document.getElementById('addStudentModal');
    const cancelBtn = document.getElementById('cancelAddStudent');
    const studentForm = document.getElementById('addStudentForm');
    const searchInput = document.getElementById('searchInput');
    const modalTitle = document.querySelector('#addStudentModal h3');

    // --- Functions ---
    const renderTable = () => {
        studentTableBody.innerHTML = '';
        if (filteredStudents.length === 0) {
            studentTableBody.innerHTML = '<tr><td colspan="5" class="p-4 text-center text-gray-500">未找到学生</td></tr>';
            return;
        }
        filteredStudents.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="p-2 border-t">${student.id}</td>
                <td class="p-2 border-t">${student.name}</td>
                <td class="p-2 border-t">${student.age}</td>
                <td class="p-2 border-t">${student.grade}</td>
                <td class="p-2 border-t">
                    <button class="bg-yellow-500 text-white p-1 rounded edit-btn" data-id="${student.id}">编辑</button>
                    <button class="bg-red-500 text-white p-1 rounded delete-btn" data-id="${student.id}">删除</button>
                </td>
            `;
            studentTableBody.appendChild(row);
        });
    };

    const filterStudents = () => {
        const searchTerm = searchInput.value.toLowerCase();
        filteredStudents = students.filter(student =>
            student.name.toLowerCase().includes(searchTerm) ||
            String(student.id).includes(searchTerm)
        );
        renderTable();
    };

    const openModal = (mode = 'add', student = null) => {
        studentForm.reset();
        if (mode === 'edit' && student) {
            modalTitle.textContent = '编辑学生';
            studentForm.name.value = student.name;
            studentForm.age.value = student.age;
            studentForm.grade.value = student.grade;
            editingStudentId = student.id;
        } else {
            modalTitle.textContent = '添加新学生';
            editingStudentId = null;
        }
        modal.classList.remove('hidden');
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        editingStudentId = null;
    };

    const getNextId = () => {
        return students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    }

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const name = studentForm.name.value.trim();
        const age = studentForm.age.value;
        const grade = studentForm.grade.value.trim();

        if (!name || !age || !grade) {
            alert('请填写所有字段');
            return;
        }

        if (editingStudentId !== null) {
            // Edit mode
            const index = students.findIndex(s => s.id === editingStudentId);
            if (index !== -1) {
                students[index] = { ...students[index], name, age: parseInt(age), grade };
            }
        } else {
            // Add mode
            const newStudent = { id: getNextId(), name, age: parseInt(age), grade };
            students.push(newStudent);
        }

        filterStudents();
        closeModal();
    };

    const handleDelete = (id) => {
        const index = students.findIndex(s => s.id === id);
        if (index > -1) {
            students.splice(index, 1);
            filterStudents();
        }
    }

    const handleEdit = (id) => {
         const student = students.find(s => s.id === id);
         if (student) {
             openModal('edit', student);
         }
    }

    // --- Event Listeners ---
    addStudentBtn.addEventListener('click', () => openModal('add'));
    cancelBtn.addEventListener('click', closeModal);
    studentForm.addEventListener('submit', handleFormSubmit);
    searchInput.addEventListener('input', filterStudents);

    studentTableBody.addEventListener('click', (e) => {
        const target = e.target;
        const id = parseInt(target.dataset.id);
        if (target.classList.contains('delete-btn')) {
            handleDelete(id);
        } else if (target.classList.contains('edit-btn')) {
            handleEdit(id);
        }
    });

    // --- Initial Render ---
    renderTable();
});
