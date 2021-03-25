import React from 'react'
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

var image_source = 'https://firebasestorage.googleapis.com/v0/b/clue-garden.appspot.com/o/fb-share-01.jpg?alt=media&token=c3338073-ed0e-4861-a7a2-e2cade0c2c9b';

const useShare = (source) => {
    if (source != undefined) image_source = source;

    const share = React.useCallback(() => {
        FileSystem.downloadAsync(
            image_source,
            FileSystem.documentDirectory + 'cluegarden.jpeg'
        )
            .then(({ uri }) => {
                console.log('Finished downloading to ', uri);

                Sharing.shareAsync(uri, { dialogTitle: 'Cluegarden' });
            })
            .catch(error => {
                console.error(error);
            });
    }, []);
    return share;
}

export default useShare;
