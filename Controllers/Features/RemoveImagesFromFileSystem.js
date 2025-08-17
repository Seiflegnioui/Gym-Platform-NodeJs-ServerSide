const fs  = require('fs')
const path  = require('path')
const RemoveImagesFromFileSystem = (modelobject,dir) => {
    const imagePath = path.resolve(__dirname, '..', 'public', dir, modelobject.image)
    fs.unlink(imagePath, (err) => {
        if (err) {
            console.error('Error deleting file:', err);
            return;
        }
        console.log('File deleted successfully');
    });
    modelobject.images.forEach((image) => {
        const imagesPath = path.resolve(__dirname, '..', 'public', dir, image)
        fs.unlink(imagesPath, (err) => {
            if (err) {
                console.error('Error deleting file:', err);
                return;
            }
            console.log('File deleted successfully');
        });
    })
}

module.exports = RemoveImagesFromFileSystem