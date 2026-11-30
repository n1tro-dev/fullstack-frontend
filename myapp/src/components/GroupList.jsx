import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DataGrid } from '@mui/x-data-grid';
import { Snackbar, IconButton, Tooltip, Chip, Stack } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../api';
import GroupForm from './GroupForm';

function GroupList() {
  const queryClient = useQueryClient();
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const { data: groups = [], isLoading, isError } = useQuery({
    queryKey: ['groups'],
    queryFn: async () => {
      const res = await api.get('/api/groups');
      return res?.data || [];
    },
  });

  const { data: students = [] } = useQuery({
    queryKey: ['students'],
    queryFn: async () => {
      const res = await api.get('/api/students');
      return res?.data || [];
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/api/groups/${id}`),
    onSuccess: () => {
      setOpenSnackbar(true);
      queryClient.invalidateQueries({ queryKey: ['groups'] });
      queryClient.invalidateQueries({ queryKey: ['students'] });
    },
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'name', headerName: 'Название группы', width: 220 },
    {
      field: 'students',
      headerName: 'Студенты в группе',
      width: 400,
      sortable: false,
      renderCell: (params) => {
        const groupStudents =
          params.row.students && params.row.students.length > 0
            ? params.row.students
            : students.filter((s) => s.group?.id === params.row.id);

        if (groupStudents.length === 0) {
          return <span style={{ color: '#888' }}>Нет студентов</span>;
        }

        return (
          <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap sx={{ py: 1 }}>
            {groupStudents.map((s) => (
              <Chip key={s.id} label={s.name} size="small" />
            ))}
          </Stack>
        );
      },
    },
    {
      field: 'actions',
      headerName: 'Действия',
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Tooltip title="Удалить группу">
          <IconButton
            aria-label="delete"
            color="error"
            size="small"
            onClick={() => {
              if (window.confirm(`Удалить группу ${params.row.name}?`)) {
                deleteMutation.mutate(params.row.id);
              }
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      ),
    },
  ];

  if (isLoading) return <div>Загрузка...</div>;
  if (isError) return <div>Ошибка загрузки данных</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h2>Список групп</h2>
        <GroupForm />
      </div>

      <div style={{ height: 450, width: '100%', backgroundColor: '#fff' }}>
        <DataGrid
          rows={groups}
          columns={columns}
          getRowId={(row) => row.id}
          getRowHeight={() => 'auto'}
          disableRowSelectionOnClick
        />
      </div>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        message="Группа успешно удалена"
      />
    </div>
  );
}

export default GroupList;