import Layout from '../common/layout/Layout';
import CustomButton from '../common/cuctomBtn/CustomButton';

const ComponentsLibraryScreen = () => {
    return (
        <Layout hasBurger bgImageType="none" customStyle={{paddingHorizontal: 24, paddingTop: 110}}>
            <CustomButton onPress={() => null} text={'dodaj ćwiczenie'} type={'secondary'} />
            <CustomButton onPress={() => null} text={'ZAPISZ PLAN'} isLoading={false} />

            <CustomButton onPress={() => null} text={'dodaj ćwiczenie'} type={'secondary-add'} />
            <CustomButton onPress={() => null} text={'dodaj ćwiczenie'} type={'special-claw'} />
            <CustomButton onPress={() => null} text={'dodaj ćwiczenie'} type={'special-timer'} />
        </Layout>
    );
};
export default ComponentsLibraryScreen;
