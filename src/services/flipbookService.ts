export interface Flipbook {
  id: string;
  name: string;
  file: string;
  data?: string; // Base64 data for localStorage
}

class FlipbookService {
  private readonly STORAGE_KEY = 'mymanga_flipbooks';

  // Obtener todos los flipbooks del localStorage
  async getFlipbooks(): Promise<Flipbook[]> {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      return [];
    } catch (error) {
      console.error('Error al obtener flipbooks:', error);
      return [];
    }
  }

  // Subir un nuevo PDF
  async uploadPDF(file: File): Promise<Flipbook> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async () => {
        try {
          const base64Data = reader.result as string;
          const flipbook: Flipbook = {
            id: Date.now().toString(),
            name: file.name,
            file: `/archives/${file.name}`,
            data: base64Data
          };

          // Guardar en localStorage
          const existingFlipbooks = await this.getFlipbooks();
          existingFlipbooks.push(flipbook);
          localStorage.setItem(this.STORAGE_KEY, JSON.stringify(existingFlipbooks));

          resolve(flipbook);
        } catch (error) {
          reject(error);
        }
      };

      reader.onerror = () => reject(new Error('Error al leer el archivo'));
      reader.readAsDataURL(file);
    });
  }

  // Eliminar un flipbook
  async deleteFlipbook(filename: string): Promise<void> {
    try {
      const existingFlipbooks = await this.getFlipbooks();
      const filteredFlipbooks = existingFlipbooks.filter(
        flipbook => flipbook.name !== filename
      );
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredFlipbooks));
    } catch (error) {
      console.error('Error al eliminar flipbook:', error);
      throw error;
    }
  }

  // Obtener un flipbook específico
  async getFlipbook(id: string): Promise<Flipbook | null> {
    try {
      const flipbooks = await this.getFlipbooks();
      return flipbooks.find(flipbook => flipbook.id === id) || null;
    } catch (error) {
      console.error('Error al obtener flipbook:', error);
      return null;
    }
  }
}

export const flipbookService = new FlipbookService();
