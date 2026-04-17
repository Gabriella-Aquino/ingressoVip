import { ResumoPipe } from './resumo.pipe';

describe('ResumoPipe', () => {
  const pipe = new ResumoPipe();

  it('should keep the original text when it is smaller than the limit', () => {
    expect(pipe.transform('Angular', 10)).toBe('Angular');
  });

  it('should truncate the text and append ellipsis', () => {
    expect(pipe.transform('Angular Conference Brasil', 10)).toBe('Angular Co...');
  });
});
