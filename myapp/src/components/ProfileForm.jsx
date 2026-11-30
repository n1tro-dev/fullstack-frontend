import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, Stack } from '@mui/material';
import api from '../api';

function ProfileForm({ student, onCancel }) {
  const [bio, setBio] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (profileData) => api.post(`/api/profiles/student/${student.id}`, profileData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['students'] });
      onCancel();
    },
  });

  const handleSubmit = () => {
    mutation.mutate({ bio, githubUrl });
  };

  return (
    <Dialog open={true} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>Профиль студента: {student.name}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} mt={1}>
          <TextField
            autoFocus
            label="Краткая биография (Bio)"
            fullWidth
            multiline
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <TextField
            label="Ссылка на GitHub"
            type="url"
            fullWidth
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel}>Отмена</Button>
        <Button onClick={handleSubmit} variant="contained" disabled={mutation.isPending}>
          {mutation.isPending ? 'Сохранение...' : 'Создать профиль'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ProfileForm;